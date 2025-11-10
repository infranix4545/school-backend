const multer = require("multer");

const upload_s3_multer = (storage, req, res) => {
    console.log('=================================>hit');
    // const pp = Promise.resolve(getPath(req,res));
    // pp.then(value => {})

    try {

        let upload = multer({ storage: storage }).single('profile-file');
        upload(req, res, function (err) {
            console.log(req.file);
            if (!req.file) {
                return res.send('Please select an image to upload');
            }
            else {
            }
        });
        console.log("upload end");
    } catch (err) {
        console.log(err)
        return res.send(err)
    }


}