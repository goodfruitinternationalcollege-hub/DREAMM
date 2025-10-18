export default async function handler(req,res){
  // In production verify with Paystack secret server-side.
  // This stub responds with success for demo references starting with 'DS-'
  const { reference } = req.body || {};
  if(!reference) return res.status(400).json({error:'missing reference'});
  if(reference.startsWith('DS-')) return res.status(200).json({status:'success', reference});
  return res.status(400).json({status:'failed'});
}
