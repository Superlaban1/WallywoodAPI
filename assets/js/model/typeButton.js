const buttonTypes = new Map([
  ["home", {
    text: "FORSIDE",
    className: "button--header",
  }],
  ["posters", {
    text: "PLAKATER",
    className: "button--header",
  }],
  ["about", {
    text: "OM OS",
    className: "button--header",
  }],
  ["contact", {
    text: "KONTAKT OS",
    className: "button--header",
  }],
  ["header-login", {
    text: "LOGIN",
    className: "button--header",
  }],
  ["read-more", {
    text: "læs mere",
    className: "button--primary",
  }],
  ["basket", {
    text: "læg i kurv",
    className: "button--primary",
  }],
  ["favorite", {
    text: "Favorit",
    className: "button--primary",
    icon: {
      src: "assets/img/heart-regular-full.svg",
      alt: "",
    },
  }],
  ["send", {
    text: "Send",
    className: "button--primary",
  }],
  ["cancel", {
    text: "Annuller",
    className: "button--primary",
  }],
  ["login", {
    text: "Login",
    className: "button--primary",
  }],
]);

export const getButtonConfig = (type) => {
  const config = buttonTypes.get(type);

  if (!config) {
    throw new Error(`Ukendt knaptype: ${type}`);
  }

  return config;
};
