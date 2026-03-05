import Router from 'express'
const router = Router()

import AuthController from '../controllers/authController.js';
import UserController from '../controllers/userController.js';
import verifyToken from '../middleware/authjwt.js';
import TeamController from '../controllers/teamController.js';
import MemberController from '../controllers/memberController.js';
 
router.post('/register', AuthController.register)
router.post('/login', AuthController.login)
router.get('/users', [verifyToken], UserController.index)
router.get('/users/:id', [verifyToken], UserController.show)
router.put('/users/:id/password', [verifyToken], UserController.updatePassword)
router.delete('/users/:id', [verifyToken], UserController.destroy)

router.get('/teams', TeamController.index);
router.get('/teams/:id', TeamController.show);
router.post('/teams', TeamController.store);
router.put('/teams/:id', TeamController.update);
router.delete('/teams/:id', TeamController.destroy);

router.get('/members', MemberController.index);
router.get('/members/:id', MemberController.show);
router.post('/members', MemberController.store);
router.put('/members/:id', MemberController.update);
router.delete('/members/:id', MemberController.destroy);

export default router
