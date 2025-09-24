import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Grievance {
  id: string;
  tokenId: string;
  mobileNo: string;
  title: string;
  description: string;
  department: string;
  images: string[];
  status: 'submitted' | 'pending' | 'closed';
  likes: number;
  upvotes: number;
  submittedAt: string;
  updatedAt: string;
}

export class DatabaseService {
  private static GRIEVANCES_KEY = 'grievances';
  private static USER_KEY = 'current_user';

  // Generate a unique token ID
  static generateTokenId(): string {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 10000);
    return `GRV${timestamp}${random}`;
  }

  // Save grievance to local storage
  static async saveGrievance(grievance: Omit<Grievance, 'id' | 'tokenId' | 'submittedAt' | 'updatedAt'>): Promise<Grievance> {
    try {
      const id = Date.now().toString();
      const tokenId = this.generateTokenId();
      const timestamp = new Date().toISOString();
      
      const newGrievance: Grievance = {
        ...grievance,
        id,
        tokenId,
        submittedAt: timestamp,
        updatedAt: timestamp,
      };

      const existingGrievances = await this.getAllGrievances();
      const updatedGrievances = [...existingGrievances, newGrievance];
      
      await AsyncStorage.setItem(this.GRIEVANCES_KEY, JSON.stringify(updatedGrievances));
      return newGrievance;
    } catch (error) {
      console.error('Error saving grievance:', error);
      throw error;
    }
  }

  // Get all grievances
  static async getAllGrievances(): Promise<Grievance[]> {
    try {
      const grievancesJson = await AsyncStorage.getItem(this.GRIEVANCES_KEY);
      return grievancesJson ? JSON.parse(grievancesJson) : [];
    } catch (error) {
      console.error('Error getting grievances:', error);
      return [];
    }
  }

  // Get grievances by status
  static async getGrievancesByStatus(status: 'submitted' | 'pending' | 'closed'): Promise<Grievance[]> {
    try {
      const allGrievances = await this.getAllGrievances();
      return allGrievances.filter(grievance => grievance.status === status);
    } catch (error) {
      console.error('Error getting grievances by status:', error);
      return [];
    }
  }

  // Update grievance likes/upvotes
  static async updateGrievanceInteraction(id: string, likes: number, upvotes: number): Promise<void> {
    try {
      const grievances = await this.getAllGrievances();
      const updatedGrievances = grievances.map(grievance => 
        grievance.id === id 
          ? { ...grievance, likes, upvotes, updatedAt: new Date().toISOString() }
          : grievance
      );
      
      await AsyncStorage.setItem(this.GRIEVANCES_KEY, JSON.stringify(updatedGrievances));
    } catch (error) {
      console.error('Error updating grievance interaction:', error);
      throw error;
    }
  }

  // Save current user mobile number
  static async saveCurrentUser(mobileNo: string): Promise<void> {
    try {
      await AsyncStorage.setItem(this.USER_KEY, mobileNo);
    } catch (error) {
      console.error('Error saving current user:', error);
      throw error;
    }
  }

  // Get current user mobile number
  static async getCurrentUser(): Promise<string | null> {
    try {
      return await AsyncStorage.getItem(this.USER_KEY);
    } catch (error) {
      console.error('Error getting current user:', error);
      return null;
    }
  }

  // Clear all data
  static async clearAllData(): Promise<void> {
    try {
      await AsyncStorage.removeItem(this.GRIEVANCES_KEY);
      await AsyncStorage.removeItem(this.USER_KEY);
    } catch (error) {
      console.error('Error clearing data:', error);
      throw error;
    }
  }
}