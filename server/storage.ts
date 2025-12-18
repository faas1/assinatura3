import { supabase } from "./supabase";
import {
  type User,
  type Contract,
  type SignatureLog,
  type AuditTrail,
  type InsertUser,
  type InsertContract,
  type InsertSignatureLog,
  type InsertAuditTrail,
} from "@shared/schema";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByCpf(cpf: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  upsertUser(user: InsertUser): Promise<User>;
  
  getAllContracts(): Promise<Contract[]>;
  getContract(id: string): Promise<Contract | undefined>;
  getContractByToken(token: string): Promise<Contract | undefined>;
  createContract(contract: InsertContract): Promise<Contract>;
  updateContract(id: string, data: Partial<InsertContract>): Promise<Contract | undefined>;
  
  createSignatureLog(log: InsertSignatureLog): Promise<SignatureLog>;
  createAuditTrail(audit: InsertAuditTrail): Promise<AuditTrail>;
}

export class SupabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const { data, error } = await supabase
      .from("users")
      .select("*")
      .eq("id", id)
      .single();
    
    if (error || !data) return undefined;
    return data as User;
  }

  async getUserByCpf(cpf: string): Promise<User | undefined> {
    const { data, error } = await supabase
      .from("users")
      .select("*")
      .eq("cpf", cpf)
      .single();
    
    if (error || !data) return undefined;
    return data as User;
  }

  async createUser(user: InsertUser): Promise<User> {
    const { data, error } = await supabase
      .from("users")
      .insert(user)
      .select()
      .single();
    
    if (error) throw new Error(`Failed to create user: ${error.message}`);
    return data as User;
  }

  async upsertUser(user: InsertUser): Promise<User> {
    const { data, error } = await supabase
      .from("users")
      .upsert(user, { onConflict: "cpf" })
      .select()
      .single();
    
    if (error) throw new Error(`Failed to upsert user: ${error.message}`);
    return data as User;
  }

  async getAllContracts(): Promise<Contract[]> {
    const { data, error } = await supabase
      .from("contracts")
      .select("*")
      .order("created_at", { ascending: true });
    
    if (error) throw new Error(`Failed to fetch contracts: ${error.message}`);
    return (data || []) as Contract[];
  }

  async getContract(id: string): Promise<Contract | undefined> {
    const { data, error } = await supabase
      .from("contracts")
      .select("*")
      .eq("id", id)
      .single();
    
    if (error || !data) return undefined;
    return data as Contract;
  }

  async getContractByToken(token: string): Promise<Contract | undefined> {
    const { data, error } = await supabase
      .from("contracts")
      .select("*")
      .eq("access_token", token)
      .single();
    
    if (error || !data) return undefined;
    return data as Contract;
  }

  async createContract(contract: InsertContract): Promise<Contract> {
    const { data, error } = await supabase
      .from("contracts")
      .insert(contract)
      .select()
      .single();
    
    if (error) throw new Error(`Failed to create contract: ${error.message}`);
    return data as Contract;
  }

  async updateContract(id: string, updateData: Partial<InsertContract>): Promise<Contract | undefined> {
    const { data, error } = await supabase
      .from("contracts")
      .update(updateData)
      .eq("id", id)
      .select()
      .single();
    
    if (error || !data) return undefined;
    return data as Contract;
  }

  async createSignatureLog(log: InsertSignatureLog): Promise<SignatureLog> {
    const { data, error } = await supabase
      .from("signature_logs")
      .insert(log)
      .select()
      .single();
    
    if (error) throw new Error(`Failed to create signature log: ${error.message}`);
    return data as SignatureLog;
  }

  async createAuditTrail(audit: InsertAuditTrail): Promise<AuditTrail> {
    const { data, error } = await supabase
      .from("audit_trail")
      .insert(audit)
      .select()
      .single();
    
    if (error) throw new Error(`Failed to create audit trail: ${error.message}`);
    return data as AuditTrail;
  }
}

export const storage = new SupabaseStorage();
