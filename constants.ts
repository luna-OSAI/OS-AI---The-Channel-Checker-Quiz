
import { Channel, Section, ResultContent } from './types';

export const QUIZ_SECTIONS: Section[] = [
  {
    id: 1,
    title: 'Avatar & Offer Clarity',
    questions: [
      { id: 's1q1', text: 'Do you have a clearly defined ideal customer profile written down?', channels: [Channel.SEO, Channel.ContentMarketing] },
      { id: 's1q2', text: 'Do you know the top 3 problems your ideal customer is actively trying to solve?', channels: [Channel.SEO, Channel.ContentMarketing] },
      { id: 's1q3', text: 'Is your current offer tailored specifically to that ideal customer and their needs?', channels: [Channel.PaidAds, Channel.Partnerships] },
      { id: 's1q4', text: 'Does your website or social media clearly explain what you do and who it’s for?', channels: [Channel.SEO, Channel.ContentMarketing] },
      { id: 's1q5', text: 'Do you regularly update your messaging based on real customer feedback or behavior?', channels: [Channel.PaidAds, Channel.Referrals] }
    ]
  },
  {
    id: 2,
    title: 'Channel Utilisation & Diversification',
    questions: [
      { id: 's2q1', text: 'Are you currently generating leads from at least 2 different marketing channels? (Cold, Warm, Social Media, Paid Ads)', channels: [Channel.Referrals, Channel.Partnerships] },
      { id: 's2q2', text: 'Do you consistently use cold outreach (DMs, emails, calls) to generate leads?', channels: [Channel.Partnerships] },
      { id: 's2q3', text: 'Do you receive leads from warm sources like referrals, affiliates, or past clients?', channels: [Channel.Referrals] },
      { id: 's2q4', text: 'Are you posting free content on social media to attract leads weekly?', channels: [Channel.ContentMarketing] },
      { id: 's2q5', text: 'Are you running paid ads (Google, Meta, etc.) to generate leads?', channels: [Channel.PaidAds] }
    ]
  },
  {
    id: 3,
    title: 'Lead Magnet & Funnel Assets',
    questions: [
      { id: 's3q1', text: 'Do you have at least one free lead magnet to attract potential clients?', channels: [Channel.PaidAds, Channel.SEO] },
      { id: 's3q2', text: 'Is your lead magnet clearly connected to your main offer?', channels: [Channel.PaidAds, Channel.ContentMarketing] },
      { id: 's3q3', text: 'Do you have a dedicated landing page where people can opt in for your lead magnet?', channels: [Channel.PaidAds, Channel.SEO] },
      { id: 's3q4', text: 'Does your lead magnet consistently generate new email leads?', channels: [Channel.PaidAds, Channel.Referrals] },
      { id: 's3q5', text: 'Are you actively promoting your lead magnet on at least one marketing channel?', channels: [Channel.Partnerships, Channel.ContentMarketing] }
    ]
  },
  {
    id: 4,
    title: 'Nurture & Automation Systems',
    questions: [
      { id: 's4q1', text: 'Do you have automated emails that go out after someone opts into your lead magnet?', channels: [Channel.SEO, Channel.PaidAds] },
      { id: 's4q2', text: 'Do you send regular follow-up emails or content to stay top-of-mind with leads?', channels: [Channel.Referrals, Channel.ContentMarketing] },
      { id: 's4q3', text: 'Is your CRM or email tool set up to track and segment lead activity?', channels: [Channel.Partnerships, Channel.PaidAds] },
      { id: 's4q4', text: 'Do you send reminders for any booked calls or consults automatically?', channels: [Channel.Referrals, Channel.PaidAds] },
      { id: 's4q5', text: 'Do you have a system in place to re-engage cold or inactive leads?', channels: [Channel.Partnerships, Channel.Referrals] }
    ]
  }
];

export const RESULTS_MAP: Record<Channel, ResultContent> = {
  [Channel.SEO]: {
    identity: 'The Organic Authority',
    headline: 'You’re the Inbound Expert!',
    insight: 'Your business thrives on being found when it matters most. You have the seeds of a high-trust, low-cost customer acquisition engine.',
    hiddenProblem: 'SEO is a long game; relying solely on it can leave you vulnerable to algorithm shifts or slow cash-flow seasons.',
    quickWin: 'Audit your top 5 highest-traffic pages and ensure they have a clear, high-value call-to-action today.',
    aiAngle: 'AI can accelerate your keyword research and content production by 10x, turning "slow SEO" into a fast-moving traffic source.'
  },
  [Channel.PaidAds]: {
    identity: 'The Traffic Architect',
    headline: 'You’re the Growth Specialist!',
    insight: 'You understand that attention can be bought and scaled. Your ability to deploy capital for customers is a massive competitive advantage.',
    hiddenProblem: 'Rising ad costs can eat your margins if your backend funnel isn’t hyper-efficient at converting that paid traffic.',
    quickWin: 'Set up a simple retargeting ad for anyone who visited your checkout page but didn’t complete the booking.',
    aiAngle: 'Modern AI can automate your ad copy variations and audience targeting, ensuring your budget only goes where the conversions are.'
  },
  [Channel.ContentMarketing]: {
    identity: 'The Thought Leader',
    headline: 'You’re the Community Builder!',
    insight: 'Your voice is your value. People follow you because they trust your expertise, making your sales cycle feel like a natural conversation.',
    hiddenProblem: 'Being the face of the business can lead to burnout. If you stop posting, the leads often stop flowing.',
    quickWin: 'Repurpose one long-form video or article into 5 short social posts to extend your reach without extra work.',
    aiAngle: 'AI can act as your personal editor, spinning your unique insights into multiple formats while maintaining your authentic brand voice.'
  },
  [Channel.Referrals]: {
    identity: 'The Trusted Networker',
    headline: 'You’re the Connection King!',
    insight: 'Your reputation precedes you. High-quality leads come through your door pre-sold because of the trust others have in you.',
    hiddenProblem: 'Referrals are often "reactive." Relying on them makes it difficult to predict exactly when the next big deal will land.',
    quickWin: 'Reach out to three past happy clients today and specifically ask for one introduction to someone like them.',
    aiAngle: 'Use AI-driven CRM tools to automatically track your network and remind you to "stay warm" with key referral partners without the manual tracking.'
  },
  [Channel.Partnerships]: {
    identity: 'The Strategic Ally',
    headline: 'You’re the Leveraged Leader!',
    insight: 'You know that 1 + 1 = 3. By aligning with others, you access massive audiences and create win-win scenarios that scale rapidly.',
    hiddenProblem: 'Partnerships require constant maintenance and clear communication. Friction in these relationships can halt your growth.',
    quickWin: 'Create a simple "Partner Kit" (a one-pager) that makes it incredibly easy for others to promote you.',
    aiAngle: 'AI can help you identify high-affinity potential partners and draft personalized outreach that cuts through the noise.'
  }
};
