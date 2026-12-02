import { Request, Response } from 'express';
import {
  registerUser,
  loginUser,
  logoutUser,
  getCurrentUser,
  VerifyOtp,
  NewOtpsend,
  forgotPassword,
} from '../src/Auth/auth.controller.js';
import prisma from '../src/config/prisma.js';
import redis from '../src/config/redis.js';
import bcrypt from 'bcrypt';
import { generateToken, GenerateVerifyToken } from '../src/utils/jwt.js';
import { generateOtp } from '../src/utils/OtpGeneration.js';
import { sendEmail } from '../src/utils/sendEmail.js';

// Mock dependencies
jest.mock('../src/config/prisma.js', () => ({
  __esModule: true,
  default: {
    user: {
      findUnique: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
    },
  },
}));

jest.mock('../src/config/redis.js', () => ({
  __esModule: true,
  default: {
    set: jest.fn().mockResolvedValue('OK'),
    get: jest.fn(),
    del: jest.fn().mockResolvedValue(1),
  },
}));

jest.mock('bcrypt', () => ({
  hash: jest.fn().mockResolvedValue('hashed_password_123'),
  compare: jest.fn(),
}));

jest.mock('../src/utils/jwt.js', () => ({
  generateToken: jest.fn().mockReturnValue('mocked_jwt_token'),
  GenerateVerifyToken: jest.fn().mockReturnValue('mocked_verify_token'),
}));

jest.mock('../src/utils/OtpGeneration.js', () => ({
  generateOtp: jest.fn().mockResolvedValue('123456'),
}));

jest.mock('../src/utils/sendEmail.js', () => ({
  sendEmail: jest.fn().mockResolvedValue(true),
}));

describe('Auth Controller Tests', () => {
  let req: Partial<Request>;
  let res: Partial<Response>;
  let jsonMock: jest.Mock;
  let statusMock: jest.Mock;
  let cookieMock: jest.Mock;
  let clearCookieMock: jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
    jsonMock = jest.fn().mockReturnThis();
    statusMock = jest.fn().mockReturnValue({ json: jsonMock });
    cookieMock = jest.fn().mockReturnThis();
    clearCookieMock = jest.fn().mockReturnThis();

    req = {
      body: {},
      cookies: {},
      headers: {},
    };

    res = {
      status: statusMock,
      json: jsonMock,
      cookie: cookieMock,
      clearCookie: clearCookieMock,
    };
  });

  describe('registerUser', () => {
    it('should return 400 if required fields are missing or invalid types', async () => {
      req.body = { name: 'A', email: '', password: '123' };
      await registerUser(req as Request, res as Response);
      expect(statusMock).toHaveBeenCalledWith(400);
      expect(jsonMock).toHaveBeenCalledWith(
        expect.objectContaining({ success: false })
      );
    });

    it('should return 409 if email already exists', async () => {
      req.body = {
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123',
      };
      (prisma.user.findUnique as jest.Mock).mockResolvedValue({ id: 1 });

      await registerUser(req as Request, res as Response);
      expect(statusMock).toHaveBeenCalledWith(409);
      expect(jsonMock).toHaveBeenCalledWith(
        expect.objectContaining({ code: 'USER_ALREADY_EXISTS' })
      );
    });

    it('should register successfully and send OTP when valid', async () => {
      req.body = {
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123',
      };
      (prisma.user.findUnique as jest.Mock).mockResolvedValue(null);

      await registerUser(req as Request, res as Response);
      expect(statusMock).toHaveBeenCalledWith(200);
      expect(jsonMock).toHaveBeenCalledWith(
        expect.objectContaining({ success: true, code: 'OTP_REQUIRED' })
      );
      expect(cookieMock).toHaveBeenCalledWith(
        'otp_verification',
        'mocked_verify_token',
        expect.any(Object)
      );
    });
  });

  describe('loginUser', () => {
    it('should return 400 for invalid inputs', async () => {
      req.body = { email: '', password: '' };
      await loginUser(req as Request, res as Response);
      expect(statusMock).toHaveBeenCalledWith(400);
      expect(jsonMock).toHaveBeenCalledWith(
        expect.objectContaining({ code: 'INVALID_INPUT' })
      );
    });

    it('should return 401 if user not found or password incorrect', async () => {
      req.body = { email: 'test@example.com', password: 'wrongpassword' };
      (prisma.user.findUnique as jest.Mock).mockResolvedValue(null);

      await loginUser(req as Request, res as Response);
      expect(statusMock).toHaveBeenCalledWith(401);
      expect(jsonMock).toHaveBeenCalledWith(
        expect.objectContaining({ code: 'INVALID_CREDENTIALS' })
      );
    });

    it('should send verification OTP if user is not verified', async () => {
      req.body = { email: 'test@example.com', password: 'password123' };
      (prisma.user.findUnique as jest.Mock).mockResolvedValue({
        id: 1,
        name: 'Test',
        email: 'test@example.com',
        password: 'hashed',
        userVerified: false,
        OneTimeID: 'uuid-1',
      });
      (bcrypt.compare as jest.Mock).mockResolvedValue(true);

      await loginUser(req as Request, res as Response);
      expect(statusMock).toHaveBeenCalledWith(403);
      expect(jsonMock).toHaveBeenCalledWith(
        expect.objectContaining({ code: 'USER_NOT_VERIFIED' })
      );
    });

    it('should login successfully if user is verified', async () => {
      req.body = { email: 'test@example.com', password: 'password123' };
      (prisma.user.findUnique as jest.Mock).mockResolvedValue({
        id: 1,
        name: 'Test',
        email: 'test@example.com',
        password: 'hashed',
        userVerified: true,
        Role: 'USER',
        OneTimeID: 'uuid-1',
      });
      (bcrypt.compare as jest.Mock).mockResolvedValue(true);

      await loginUser(req as Request, res as Response);
      expect(statusMock).toHaveBeenCalledWith(200);
      expect(jsonMock).toHaveBeenCalledWith(
        expect.objectContaining({ success: true, message: 'Logged in successfully.' })
      );
    });
  });

  describe('logoutUser', () => {
    it('should clear cookies and delete cache on logout', async () => {
      (req as any).user = { OneTimeID: 'uuid-1' };
      await logoutUser(req as Request, res as Response);
      expect(statusMock).toHaveBeenCalledWith(200);
      expect(clearCookieMock).toHaveBeenCalledWith('token', expect.any(Object));
      expect(redis.del).toHaveBeenCalledWith('user:profile:uuid-1');
    });
  });

  describe('getCurrentUser', () => {
    it('should return 401 if no token provided', async () => {
      req.cookies = {};
      req.headers = {};
      await getCurrentUser(req as Request, res as Response);
      expect(statusMock).toHaveBeenCalledWith(401);
      expect(jsonMock).toHaveBeenCalledWith(
        expect.objectContaining({ code: 'NOT_AUTHENTICATED' })
      );
    });

    it('should return cached user if cache exists and matches', async () => {
      req.cookies = { token: 'some_token' };
      (req as any).user = { OneTimeID: 'uuid-1', id: 1 };
      const cachedUserObj = {
        id: 1,
        name: 'Test',
        email: 'test@example.com',
        Role: 'USER',
        OneTimeID: 'uuid-1',
        createdAt: new Date(),
        userVerified: true,
      };
      (redis.get as jest.Mock).mockResolvedValue(JSON.stringify(cachedUserObj));

      await getCurrentUser(req as Request, res as Response);
      expect(statusMock).toHaveBeenCalledWith(200);
      expect(jsonMock).toHaveBeenCalledWith(
        expect.objectContaining({ success: true, source: 'cache' })
      );
    });
  });

  describe('VerifyOtp', () => {
    it('should return 401 if OTP session is invalid', async () => {
      (req as any).otpUser = {};
      await VerifyOtp(req as Request, res as Response);
      expect(statusMock).toHaveBeenCalledWith(401);
      expect(jsonMock).toHaveBeenCalledWith(
        expect.objectContaining({ code: 'INVALID_OTP_SESSION' })
      );
    });

    it('should return 400 if OTP format is invalid', async () => {
      (req as any).otpUser = { OneTimeID: 'uuid-1' };
      req.body = { otp: '123' };
      await VerifyOtp(req as Request, res as Response);
      expect(statusMock).toHaveBeenCalledWith(400);
      expect(jsonMock).toHaveBeenCalledWith(
        expect.objectContaining({ code: 'INVALID_OTP_FORMAT' })
      );
    });

    it('should verify registration OTP and create user successfully', async () => {
      (req as any).otpUser = { OneTimeID: 'uuid-1' };
      req.body = { otp: '123456' };
      (redis.get as jest.Mock)
        .mockResolvedValueOnce('123456') // storedOtp
        .mockResolvedValueOnce(
          JSON.stringify({
            kind: 'registration',
            name: 'Test',
            email: 'test@example.com',
            password: 'hashed',
          })
        );

      (prisma.user.create as jest.Mock).mockResolvedValue({
        id: 1,
        name: 'Test',
        email: 'test@example.com',
        Role: 'USER',
        OneTimeID: 'uuid-1',
        createdAt: new Date(),
        userVerified: true,
      });

      await VerifyOtp(req as Request, res as Response);
      expect(statusMock).toHaveBeenCalledWith(201);
      expect(jsonMock).toHaveBeenCalledWith(
        expect.objectContaining({ success: true })
      );
    });
  });

  describe('NewOtpsend', () => {
    it('should return 401 if OneTimeID is missing', async () => {
      (req as any).otpUser = {};
      await NewOtpsend(req as Request, res as Response);
      expect(statusMock).toHaveBeenCalledWith(401);
    });

    it('should resend OTP successfully', async () => {
      (req as any).otpUser = { OneTimeID: 'uuid-1' };
      (redis.get as jest.Mock).mockResolvedValue(
        JSON.stringify({ email: 'test@example.com' })
      );

      await NewOtpsend(req as Request, res as Response);
      expect(statusMock).toHaveBeenCalledWith(200);
      expect(jsonMock).toHaveBeenCalledWith(
        expect.objectContaining({ success: true })
      );
    });
  });

  describe('forgotPassword', () => {
    it('should return 400 if email is missing', async () => {
      req.body = {};
      await forgotPassword(req as Request, res as Response);
      expect(statusMock).toHaveBeenCalledWith(400);
      expect(jsonMock).toHaveBeenCalledWith(
        expect.objectContaining({ code: 'EMAIL_REQUIRED' })
      );
    });

    it('should return 404 if user not found', async () => {
      req.body = { email: 'notfound@example.com' };
      (prisma.user.findUnique as jest.Mock).mockResolvedValue(null);

      await forgotPassword(req as Request, res as Response);
      expect(statusMock).toHaveBeenCalledWith(404);
      expect(jsonMock).toHaveBeenCalledWith(
        expect.objectContaining({ code: 'USER_NOT_FOUND' })
      );
    });

    it('should send reset OTP successfully if user exists', async () => {
      req.body = { email: 'test@example.com' };
      (prisma.user.findUnique as jest.Mock).mockResolvedValue({
        id: 1,
        email: 'test@example.com',
        OneTimeID: 'uuid-1',
      });

      await forgotPassword(req as Request, res as Response);
      expect(statusMock).toHaveBeenCalledWith(200);
      expect(jsonMock).toHaveBeenCalledWith(
        expect.objectContaining({ success: true })
      );
    });
  });
});
