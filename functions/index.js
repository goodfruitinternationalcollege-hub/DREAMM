// Firebase Cloud Functions stubs for Paystack verification & signed URLs
const functions = require('firebase-functions');
const admin = require('firebase-admin');
admin.initializeApp();
exports.verifyPaystack = functions.https.onRequest(async (req,res)=>{ res.send('Implement server side Paystack verify here'); });
exports.getSignedUrl = functions.https.onRequest(async (req,res)=>{ res.send('Implement signed URL generation here'); });
