import coffee from "@/assets/express.png";
import express from "@/assets/expressoImage.png";

// Dados de exemplo: o mesmo item repetido até existir o cardápio real
const expresso = {
  nome: "CAFÉ EXPRESSO",
  desc: "preparado pela passagem de água quente sob alta pressão",
  src: coffee,
  img: express,
  price: "10,00",
};

const menu = {
  coffee: Array.from({ length: 12 }, (_, index) => ({ ...expresso, id: `coffee-${index}` })),
  salt: [],
  swit: [],
};

export default menu;
