import {createContext, useContext, useState} from "react";
import Step1Traveler from "./step1";
import Step2Gender from "./step2";
import Step3OriginMedia from "./step3";
import Step4EntryRecord from "./step4";




// Este é o formato do objeto "data"
export interface RegisterData {
  nome: string;
  email: string;
  password: string;
  dataNascimento: string;
  genero: string;
  generoDesejado: string;
  hobbies: string;
  fotoUrl: string;
  localizacao: string;
  tempo_estadia: string;
  descricao: string;
  securityQuestion: string; // Nova propriedade para a pergunta de segurança
  securityAnswer: string;   // Nova propriedade para a resposta de segurança
}

// Este é o formato do que vai no "value" do Contexto
export interface RegisterContextType {
  data: RegisterData;
  setField: (field: keyof RegisterData, value: string) => void;
  
  
}

export const ThemeContext = createContext<RegisterContextType>({} as RegisterContextType);

export default function RegisterProvider({children}: {children: React.ReactNode}) {
  
    
    const [data,setData ] = useState({
    nome: '',
    email: '',
    password: '',
    dataNascimento: '',
    genero: '',
    generoDesejado: '',
    hobbies: '',
    fotoUrl: '',
    localizacao: '',
    tempo_estadia: '',
    descricao: '',
    securityQuestion: '', // Inicializa a pergunta de segurança
    securityAnswer: '',   // Inicializa a resposta de segurança
  });

  function setField(field: string, value: any) {
        setData(prev => ({ ...prev, [field]: value }));
    }

  return(
    <ThemeContext.Provider value={{ data, setField }}>
       
        {children}

        </ThemeContext.Provider>

  )

}

