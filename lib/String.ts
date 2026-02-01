type IPs = 'v4' | 'v6';
type InternetProtocolString = `IP${IPs}`

const InternetProtocol: InternetProtocolString = `IPv6`;
console.log(InternetProtocol);

type ColorString = 
    | `#${string}` 
    | `rgb(${number}, ${number}, ${number})`
    | `rgba(${number}, ${number}, ${number}, ${number})`;

const Color: ColorString = `#FFFFFF`;
console.log(Color);

// const Color: ColorString = 'RED'; // Error