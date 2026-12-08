const buttonTypes = new Map([   
["FORSIDE",{
        text: "FORSIDE",
        class: "button--header",
    }],
["plakater ",{
        text: "plakater ",
        class: "button--header",
    }]
["om os",{
        text: "om os",
        class: "button--header",
    }]
["kontakt-os",{
        text: "kontakt os",
        class: "button--header",
    }]
["login-header",{
        text: "login",
        class: "button--header",
    }]
["læs mere",{
        text: "læs mere",
        class: "button--primary",
    }]
["læg i kurv",{
        text: "læg i kurv",
        class: "button--primary",
    }]
["favorit",{
        text: "img src='assets/images/heart-regular-full.svg' alt='favorit' class='button__icon'",
        class: "button--primary",
    }]
["send",{
        text: "Send",
        class: "button--primary",
    }]
["annuller",{
        text: "Annuller",
        class: "button--primary",
    }]
["login", {
        text: "Login",
        class: "button--primary",
    }]

]);


export const getButtonConfig = (type) => {
  const config = buttonTypes.get(type);

  if (!config) {
    throw new Error(`Ukendt knaptype: ${type}`);
  }

  return config;
};




/* how to use 
const basketButton = Button("basket", () => {
  handleAddToBasket();
});
*/


