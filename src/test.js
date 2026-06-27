import CommunityJudge from './index.js';
import nacl from 'tweetnacl';
async function runTest() {
    const keyPair = nacl.sign.keyPair();
    const privateKeyHex = Buffer.from(keyPair.secretKey).toString('hex');
    const judge = new CommunityJudge(privateKeyHex);
    const request = {
        box_id: 'a'.repeat(64),
        proposition: '0008' + Buffer.from('Alice').toString('hex'),
        evidence: 'The evidence is VALID and verified.'
    };
    const response = await judge.evaluate(request);
    console.log('Judge Response:', JSON.stringify(response, null, 2));
    if (response.verdict.passed) {
        console.log('SUCCESS: Judge passed the evidence.');
    }
    else {
        console.log('FAILURE: Judge rejected the evidence.');
    }
}
runTest().catch(console.error);
//# sourceMappingURL=test.js.map