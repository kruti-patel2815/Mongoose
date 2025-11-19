let USER = require('../model/user')

exports.pageview = async(req,res)=>{
    const data = await USER.find()
    res.render('home.ejs', { data, editrecord: null })
}


exports.createData = async(req,res)=>{
    const data = req.query

    if(data.id != "")
    {
        await USER.findByIdAndUpdate(data.id,data)
    }
    else
    {
        await USER.create(data)
    }
    res.redirect('/')
}

exports.deleteData = async(req,res)=>{
    const deleteId = req.params.id

    await USER.findByIdAndDelete(deleteId)

    res.redirect('/')
}

exports.editData = async(req,res)=>{
    const editId = req.params.id

    const editrecord = await USER.findById(editId)

    const data = await USER.find()

    res.render('home.ejs',{editrecord,data})
}