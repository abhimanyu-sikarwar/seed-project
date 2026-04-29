import { Router } from 'express';
import { UserController } from '../controllers/userController';
import { authenticate } from '../middleware/auth';
import { validateUserProfileUpdate } from '../middleware/validation/user';
import { rateLimit } from '../middleware/rateLimit';

const router: Router = Router();

const userController = new UserController();

// All routes require authentication
router.use(authenticate);

router.get('/profile', rateLimit, userController.getProfile);
router.put('/profile', rateLimit, validateUserProfileUpdate, userController.updateProfile);

router.delete('/account', rateLimit, userController.deleteAccount);

export default router;
