const express = require('express');
const bodyParser = require('body-parser');
const https = require('https');
const app = express();
app.use(express.json());
app.set('view engine', 'ejs');


app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(__dirname + '/public'));

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/signup.html');
});

app.post('/', (req, res) => {
    const firstName = req.body.firstName;
    const lastName = req.body.lastName;
    const email = req.body.email;

    const data = {
        members:[{
            email_address: email,
            status: "subscribed",
            merge_fields: {
                FNAME: firstName,
                LNAME: lastName}
        }]
    };

    console.log(data.members[0].merge_fields.FNAME);


    const jsonData = JSON.stringify(data);
    const url = 'https://us17.api.mailchimp.com/3.0/lists/422d535b3f';

    const options = {
        method: 'POST',
        auth: 'dachley:21c9a525bfd993b367d88c0385fdf2df-us17'
    }

        const request = https.request(url, options, function(response) {
        response.on("data", function(data) {
            if(response.statusCode === 200) {
                res.sendFile(__dirname + '/success.html');
            }else {
                res.sendFile(__dirname + '/failure.html');

            }
            console.log(response.statusCode);
        });
    });
    request.write(jsonData);
    request.end();
});

app.post('/failure', (req, res) => {
    res.redirect('/');
});
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});



//API key
//21c9a525bfd993b367d88c0385fdf2df-us17
//Audience ID
//422d535b3f