// Import de React et Component avec leurs types
import React, { Component } from 'react';

// Définition de l'interface pour le state du composant
// Cela permet de typer l'état interne du composant
interface CounterState {
  count: number; // La propriété 'count' doit être de type number
}

// Définition de l'interface pour les props (même si vide dans ce cas)
interface CounterProps {
  // On pourrait ajouter des props ici si nécessaire
  // Par exemple: initialCount?: number;
}

// Composant de classe avec typage des props et du state
// On étend Component en spécifiant les types génériques: <Props, State>
class Counter extends Component<CounterProps, CounterState> { 
  // Initialisation du state avec le type CounterState
  state: CounterState = {
    count: 0
  };

  // Méthode pour incrémenter le compteur
  // Typée comme une fonction qui ne retourne rien (void)
  increment = (): void => {
    // setState est typé par défaut grâce à l'extension de Component
    this.setState({ count: this.state.count + 1 }); 
  }; 

  // Méthode render - déjà typée par l'héritage de Component
  render() { 
    return (
      <div> 
        <p>Compte : {this.state.count}</p> 
        <button onClick={this.increment}>Incrément</button> 
      </div>
    );
  }
} 

export default Counter;