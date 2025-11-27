let USER = require('../model/users')


exports.pageview = async (req,res)=>{
    res.render('login.ejs')
}


exports.createData = async(req,res)=>{
    const data = req.query

    await USER.create(data)
    
    res.redirect('/')

    console.log(data);
    
}

exports.loginCheck = async (req, res) => {
    const {username , email , password } = req.query

    const user = await USER.findOne({ username, email, password })



    res.redirect('/dashboard')
}


exports.deleteData = async(req,res)=>{
    const deleteId = req.params.id
    await USER.findByIdAndDelete(deleteId)
    res.redirect('/')
}


exports.editData = async(req,res)=>{
    const editId = req.params.id
    
    const data = await USER.find()

    res.render('login.ejs',{data})
}
