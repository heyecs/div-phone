import { Phone, type PhoneColor, type PhoneProps } from 'div-phone';

const color: PhoneColor = 'orange';
const props: PhoneProps = {
	color,
	shadow: false,
};
const component: typeof Phone = Phone;

// @ts-expect-error Phone colors are a closed public API.
const invalidProps: PhoneProps = { color: 'blue' };

void component;
void props;
void invalidProps;
