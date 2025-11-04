let express = require('express');
const { enquiryInsert, enquiryList, enquiryDelete, enquirySingleRow, updateRow } = require('../../controllers/web/enquiryController');
const e = require('express');
let enquiryRouter = express.Router();


enquiryRouter.post('/insert',enquiryInsert);
enquiryRouter.get('/view',enquiryList);
enquiryRouter.delete('/delete/:id',enquiryDelete);
enquiryRouter.get('/single/:id', enquirySingleRow);
enquiryRouter.put('/update/:id', updateRow);
module.exports = enquiryRouter;
