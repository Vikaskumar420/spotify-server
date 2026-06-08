const express = require('express')
const musicController = require('../controllers/music.controller')
const albumController = require('../controllers/album.controller')
const authMiddleware = require('../middlewares/authArtist.middleware')
const multer = require('multer')


const router = express.Router();

const upload = multer({
    storage: multer.memoryStorage()
})

router.post("/upload-music", authMiddleware.authArtist, upload.single('music'), musicController.createMusic)
router.get("/",authMiddleware.authUser, musicController.getAllMusics)
router.get("/albums",authMiddleware.authUser, albumController.getAllAlbums)
router.get("/albums/:albumId",authMiddleware.authUser, albumController.getAlbumById)
router.post("/createAlbum",authMiddleware.authArtist, albumController.createAlbum)


module.exports = router;