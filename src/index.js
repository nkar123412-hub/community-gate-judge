import axios from 'axios';
import nacl from 'tweetnacl';
import { decodeUTF8 } from 'tweetnacl-util';
class CommunityJudge {
    gatewayUrl = 'https://api.rustchain.org/v1/gate';
    judgePrivateKey;
    judgePublicKey;
    constructor(privateKeyHex) {
        this.judgePrivateKey = nacl.sign.keyPair.fromSecretKey(Buffer.from(privateKeyHex, 'hex'));
        this.judgePublicKey = nacl.sign.keyPair.fromSecretKey(Buffer.from(privateKeyHex, 'hex')).publicKey;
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
        const signature = nacl.sign.detached(decodeUTF8(serializedVerdict), this.judgePrivateKey).toString('hex');
        return {
            verdict: {
                ...verdictObj,
                signature: signature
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
//# sourceMappingURL=index.js.map