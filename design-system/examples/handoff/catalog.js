export const handoffs = [
  {
    id: 'checkout-receipt',
    release: 14,
    title: 'Checkout receipt',
    area: 'Payments',
    owner: 'Maya Chen',
    due: '2026-12-14',
    summary: 'Clarify whether a payment went through and what to do if it declined.',
    change: 'The receipt puts the payment result above the order details. A declined payment now includes a clear way to try again.',
    question: 'Can someone tell whether to wait, retry, or leave checkout?',
    evidence: [
      ['Payment succeeded', 'The receipt says “Payment complete” and shows the order number.'],
      ['Payment declined', 'The receipt says “Payment declined” and offers “Try another payment method.”'],
    ],
  },
  {
    id: 'invite-expiry',
    release: 15,
    title: 'Expired team invites',
    area: 'Workspace',
    owner: 'Sam Rivera',
    due: '2026-12-15',
    summary: 'Give people with an expired invite a way back into the workspace.',
    change: 'The expired-link screen keeps the workspace name visible and offers a request for a new invitation.',
    question: 'Can an invitee recover without guessing which workspace or account they used?',
    evidence: [
      ['Invite expired', 'The screen names the workspace and offers “Request a new invite.”'],
      ['Request sent', 'A confirmation says the workspace owner will get the request. It keeps the login link available.'],
    ],
  },
  {
    id: 'export-progress',
    release: 16,
    title: 'Report export progress',
    area: 'Reporting',
    owner: 'Noor Patel',
    due: '2026-12-16',
    summary: 'Show where an export stands and let people recover a failed download.',
    change: 'The export panel keeps the chosen date range visible while the report prepares. A failure keeps the same settings available for retry.',
    question: 'Can someone distinguish a long-running export from a failed export?',
    evidence: [
      ['Export preparing', 'The status says “Preparing report” and keeps the selected date range in view.'],
      ['Export failed', 'The panel says which export stopped and offers “Try again” with the same settings.'],
    ],
  },
  {
    id: 'keyboard-order',
    release: 17,
    title: 'Settings keyboard order',
    area: 'Accessibility',
    owner: 'Sam Rivera',
    due: '2026-12-17',
    summary: 'Keep keyboard focus predictable when a settings panel opens and closes.',
    change: 'Opening the settings panel puts focus on its heading. Closing it returns focus to the originating settings control.',
    question: 'Can someone enter, use, and leave the panel with a keyboard?',
    evidence: [
      ['Panel opens', 'The panel heading receives focus before the first setting.'],
      ['Panel closes', 'Escape closes the panel and returns focus to the settings control.'],
    ],
  },
  {
    id: 'account-email',
    release: 13,
    title: 'Account email confirmation',
    area: 'Account',
    owner: 'Maya Chen',
    due: '2026-12-10',
    summary: 'Explain when an email address takes effect and which inbox to check.',
    change: 'The account screen shows the new address as pending until the verification link is opened.',
    question: 'Can someone distinguish a requested change from a completed change?',
    evidence: [
      ['Confirmation pending', 'The settings screen displays both the current address and the pending address with their states.'],
      ['Confirmation complete', 'The new address appears as the active address and the success message is announced.'],
    ],
  },
]

export const decisions = {
  ready: 'Ready for review',
  changes: 'Changes requested',
  approved: 'Approved',
}

export const sampleReviews = [
  {
    id: 'sample-export', handoffId: 'export-progress', decision: 'changes', reviewer: 'Leah Brooks',
    date: '2026-12-11T16:20:00Z', note: 'Keep the original date range visible when an export fails, so a second attempt feels safe.',
    sample: true,
  },
  {
    id: 'sample-account', handoffId: 'account-email', decision: 'approved', reviewer: 'Leah Brooks',
    date: '2026-12-10T18:05:00Z', note: 'The pending address is visually distinct and explained in text.',
    sample: true,
  },
]
