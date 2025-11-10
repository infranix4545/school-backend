var nodemailer = require('nodemailer');

const sendPassword = (html_body, email, sender_email, sender_pass) => {
    // # Make the call to the client
   
    try {
        var transporter = nodemailer.createTransport({
            // host: 'smtp.gmail.com',
            port: 587,
            secure: true,
            SMTPSecure: "tls",
            service: 'gmail',
            tls: {
                rejectUnauthorized: true,
                servername: "smtp.gmail.com"
            },
            auth: {
                     user: 'infratester22@gmail.com',
                       pass: 'wdowkrzantnayriv'
            }
        });
        // console.log(transporter);
        var mailOptions = {
            from: { name: 'School App', address: 'infratester22@gmail.com' },
            to: email,
            subject: 'School App',
            html: html_body
        };
       return  transporter.sendMail(mailOptions);
    } catch (error) {
        console.log(error);
    }
}

module.exports = sendPassword;
