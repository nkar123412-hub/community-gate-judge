interface Verdict {
    passed: boolean;
    reasons: string[];
    attestation: string;
    signature: string;
}
interface JudgeRequest {
    box_id: string;
    proposition: string;
    evidence: string;
}
interface JudgeResponse {
    verdict: Verdict;
    judge_id: string;
}
declare class CommunityJudge {
    private readonly gatewayUrl;
    private readonly judgePrivateKey;
    private readonly judgePublicKey;
    constructor(privateKeyHex: string);
    evaluate(request: JudgeRequest): Promise<JudgeResponse>;
    submitVerdict(box_id: string, verdict: Verdict): Promise<void>;
}
export default CommunityJudge;
//# sourceMappingURL=index.d.ts.map