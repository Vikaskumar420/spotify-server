const Imagekit = require('@imagekit/nodejs');
const { URLEndpoints } = require('@imagekit/nodejs/resources/accounts/url-endpoints.js');



const ImagekitClint = new Imagekit({
    privateKey:process.env.IMAGEKIT_PRIVATE_KEY,
    publicKey:process.env.IMAGEKIT_PUBLIC_KEY,
    urlEndpoints:process.env.IMAGEKIT_ENDPOINT_URL
    
});


async function uploadFile(file) {
    const response = await ImagekitClint.files.upload({
        file,
        fileName:"music_"+Date.now(),
        folder:"spotify"
    });
    
    return response
}


module.exports= uploadFile