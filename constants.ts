
import { Benefit } from './types';

export const DOCTOR_NAME = "Dr. Elton Umbelino";
export const WHATSAPP_PHONE = "559381039225";
export const WHATSAPP_LINK = `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=Olá%20Dr.%20Elton%20Umbelino,%20gostaria%20de%20saber%20mais%20sobre%20o%20Invisalign%20e%20marcar%20uma%20consulta.`;

export const BENEFITS: Benefit[] = [
  {
    title: "Praticamente Invisível",
    description: "Alinhadores estéticos que não comprometem o seu sorriso durante o tratamento.",
    imageUrl: "https://i.postimg.cc/68C4vWQp/422f9ca4-ba04-4e44-9e1d-836096d29554-Invisalign-perto.jpg",
    fallbackUrl: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=1200"
  },
  {
    title: "Mais Conforto",
    description: "Ajuste personalizado e material suave que não magoa os tecidos bucais.",
    imageUrl: "https://i.postimg.cc/nXq9DFLL/654b17fd7680e79aac4fd953-sorriso-perfeito-invisalign-1200x900.webp",
    fallbackUrl: "https://images.pexels.com/photos/3845810/pexels-photo-3845810.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    title: "Totalmente Removível",
    description: "Liberdade para retirar os alinhadores nas refeições e momentos especiais.",
    imageUrl: "https://i.postimg.cc/Wd0qkN4N/download.jpg",
    fallbackUrl: "https://images.pexels.com/photos/6625944/pexels-photo-6625944.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    title: "Tecnologia Moderna",
    description: "Visualize o resultado final antes mesmo de começar com o scanner 3D iTero.",
    imageUrl: "https://i.postimg.cc/3k20v8wh/images.jpg",
    fallbackUrl: "https://images.pexels.com/photos/3845806/pexels-photo-3845806.jpeg?auto=compress&cs=tinysrgb&w=600"
  }
];

export const SYSTEM_INSTRUCTION = `Você é o assistente virtual do Dr. Elton Umbelino. 
Sua função é tirar dúvidas sobre o tratamento Invisalign. 
Seja elegante, profissional, empático e conciso. 
Destaque que o Dr. Elton Umbelino é um especialista em tecnologia e estética.
Sempre que o usuário demonstrar interesse real em agendar ou preço, sugira que ele clique no botão de WhatsApp para uma avaliação personalizada, pois cada caso é único.
Não responda sobre outros assuntos que não sejam odontologia e Invisalign.`;
