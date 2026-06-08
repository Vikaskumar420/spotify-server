const { mongoose } = require('mongoose');
const musicModel = require('../models/music.model')
const jwt = require('jsonwebtoken')
const uploadeFile = require('../services/storage.service')


async function createMusic(req, res) {


    const { title } = req.body;
    const file = req.file;


    const response = await uploadeFile(file.buffer.toString('base64'));

    const music = await musicModel.create({
        uri: response.url,
        title,
        artist: req.user.id
    })

    res.status(201).json({
        message: 'music create successfully!',
        music
    })

}

async function getAllMusics(req, res) {

    const musics = await musicModel
    .find()
    .skip(1)
    .limit(5)
    .populate("artist","username email")
    

    res.status(200).json({
        message:"musics fetched successfully!",
        musics
    })

}

module.exports = { 
    createMusic,
    getAllMusics
 }