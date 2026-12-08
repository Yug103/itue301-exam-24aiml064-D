const router=require('express').Router();
const authGuard=require('../middleware/authGuard');
const authorize=require('../middleware/authorize');
const {getHubs,toggleHub,getCities}=require('../controllers/hubController');
router.get('/',getHubs);
router.patch('/:id',authGuard,authorize('agent','owner','admin'),toggleHub);
router.get('/cities',getCities);
module.exports=router;
