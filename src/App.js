import logo from './logo.svg';
import './App.css';
import { ApolloProvider } from "@apollo/client";
import { client } from "./apollo/client";
import CompteList from "./components/CompteList";
import CreateCompte from "./components/CreateCompte";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import "./App.css";

function App() {
  return (
    <ApolloProvider client={client}>
      <div classname="min-h-screen bg-gray-50 py-8">
        <div classname="container mx-auto px-4">
          <h1 classname="text-4xl font-bold text-center mb-8 text-gray-800">
            Gestion des Comptes et Transactions
          </h1>
          <div classname="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div classname="space-y-6">
              <CreateCompte />
              <CompteList />
            </div>
            <div classname="space-y-6">
              <TransactionForm />
              <TransactionList />
            </div>
          </div>
        </div>
      </div>
    </ApolloProvider>
  );
}

export default App;
