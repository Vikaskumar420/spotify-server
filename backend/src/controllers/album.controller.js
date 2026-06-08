const jwt = require('jsonwebtoken')
const albumModel = require('../models/album.model')

async function createAlbum(req, res) {
    

    
    const {title, musics} = req.body;
    
    console.log(req.body);
    
    const album= await albumModel.create({
        title,
        musics:musics,
        artist:req.user.id,

    })

    console.log(album);
    
    

    res.status(201).json({
        message:"album created successfully!",
        album
    })


}

async function getAllAlbums(req, res) {
    
    const albums = await albumModel.find().select("title artist").populate("artist")
    res.status(200).json({
        message:"all album are fetched successfully",
        albums
    })

}

async function getAlbumById(req, res) {

    const albumId = req.params.albumId;
    console.log({albumId});
    
    const albums = await albumModel.findById(albumId).populate("artist", "username email").populate("musics")

    res.status(200).json({
        message:"album are fetched using album id",
        albums
    })


}


module.exports = {
    createAlbum,
    getAllAlbums,
    getAlbumById
};