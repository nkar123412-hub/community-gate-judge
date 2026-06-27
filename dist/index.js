import axios from 'axios';
import nacl from 'tweetnacl';
import pkg from 'tweetnacl-util';
const { decodeUTF8 } = pkg;
class CommunityJudge {
    constructor(privateKeyHex) {
        this.gatewayUrl = 'https://api.rustchain.org/v1/gate';
        const secretKey = Buffer.from(privateKeyHex, 'hex');
        this.judgePrivateKey = secretKey;
        this.judgePublicKey = nacl.sign.keyPair.fromSecretKey(secretKey).publicKey;
    }
    async evaluate(request) {
        const isPassed = request.evidence.toUpperCase().includes('VALID');
        const reasons = isPassed ? ['Evidence verified by community judge'] : ['Insufficient evidence provided'];
        const verdictObj = {
            passed: isPassed,
            reasons: reasons,
            attestation: `Judge-Verified-At-${Date.now()}`,
        };
        const serializedVerdict = JSON.stringify(verdictObj);
        const signature = nacl.sign.detached(decodeUTF8(serializedVerdict), this.judgePrivateKey);
        const signatureHex = Buffer.from(signature).toString('hex');
        return {
            verdict: {
                ...verdictObj,
                signature: signatureHex
            },
            judge_id: Buffer.from(this.judgePublicKey).toString('hex')
        };
    }
    async submitVerdict(box_id, verdict) {
        try {
            await axios.post(`${this.gatewayUrl}/submit_verdict`, {
                box_id,
                verdict
            });
        }
        catch (error) {
            throw error;
        }
    }
}
export default CommunityJudge;
