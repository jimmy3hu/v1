import { Mascota } from '../../../cliente/perfil/secciones/mascota.model';

export interface Customer {
  id: number;                
  name: string;              
  email?: string;            
  phone?: string;            
  address?: string;          
  birthDate?: string;        
  documentId?: string;       
  maritalStatus?: string;    
  photoUrl?: string;         
  mascotas?: Mascota[];      
}



