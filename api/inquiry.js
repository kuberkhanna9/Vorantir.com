import { handleInquiry } from '../server/inquiry.js';

export default { fetch: request => handleInquiry(request) };
