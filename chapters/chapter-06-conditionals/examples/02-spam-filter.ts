/**
 * Chapter 6 - Example 2: Simple Spam Filter
 *
 * AI classifies messages! Spam filters use rules like this
 * to decide: spam or not spam?
 */

const message: string = 'WIN FREE PRIZES!!! Click here now!!!';

// Convert to lowercase for easier matching
const lowerMessage: string = message.toLowerCase();

// Check for spam keywords
const hasSpamWord: boolean =
  lowerMessage.includes('free') ||
  lowerMessage.includes('winner') ||
  lowerMessage.includes('click here') ||
  lowerMessage.includes('!!!');

// Check if it's all caps or too many exclamation marks
const tooManyCaps: boolean = message === message.toUpperCase() && message.length > 10;
const tooManyExclamations: boolean = (message.match(/!/g) || []).length >= 3;

if (hasSpamWord || (tooManyCaps && tooManyExclamations)) {
  console.log('🚫 SPAM DETECTED - Message filtered!');
} else {
  console.log('✓ Safe message - Delivered!');
}

/*
 * AI CONNECTION:
 * Real spam filters use millions of examples to learn patterns.
 * But rule-based filters (like this) were the first approach!
 * Same idea: check conditions → make a decision.
 */
