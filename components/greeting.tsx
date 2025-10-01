// Import de React (nécessaire pour JSX)
import React from 'react';

// Définition de l'interface pour les props du composant
// Cela permet de typer les propriétés que le composant peut recevoir
interface GreetingProps {
  name: string; // La prop 'name' doit être de type string
}

// Composant fonctionnel avec typage des props
// On utilise l'interface GreetingProps pour typer le paramètre destructured
const Greeting: React.FC<GreetingProps> = ({ name }) => { 
  return <div>Bonjour, {name}!</div>;
};

export default Greeting;