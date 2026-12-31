/** The line shown after an answer. It always says what the message was. */
export function resultHeading(isScam: boolean, correct: boolean): string {
	const what = isScam ? 'a scam' : 'real';
	return correct ? `Right, this one is ${what}.` : `Not quite. This one is ${what}.`;
}
