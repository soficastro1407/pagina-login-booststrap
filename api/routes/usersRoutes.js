import express from 'express';
const router = express.Router();

router.get('/users', (req,res)=> {
    res.send('rota de usuários');
})

export default router;