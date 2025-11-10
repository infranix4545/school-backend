app.post('/file_upload', (req, res) => {
    console.log('=================================>hit');
    // const pp = Promise.resolve(getPath(req,res));
    // pp.then(value => {})

    try {
        var storage2 = multer.diskStorage({
            destination: function (req, file, cb) {
                console.log(file);
                if (file.originalname.split('_')[0] == '0') {
                    cb(null, './files/companies');
                } else if (file.originalname.split('_')[0] == '-1') {
                    cb(null, './files/categories');
                }
                else {
                    cb(null, './files/' + file.originalname.split('_')[0]);
                }
            },
            filename: function (req, file, cb) {
                cb(null, file.originalname)
            }
        })
        let upload = multer({ storage: storage2 }).single('profile-file');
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
})
