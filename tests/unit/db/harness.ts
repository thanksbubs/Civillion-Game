/**
 * Runs the Supabase migrations in PGlite (in-process Postgres) with a minimal stand-in for what
 * Supabase provides: the auth schema (auth.users, auth.uid()), the anon/authenticated/service_role
 * roles, and Supabase's default grants on the public schema. Tests switch roles with `as()`.
 */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { PGlite } from "@electric-sql/pglite";

const ROOT = join(import.meta.dirname, "../../..");

const SUPABASE_STUB = readFileSync(join(ROOT, "scripts/local-stack/supabase-stub.sql"), "utf8");

export type Role = "anon" | "authenticated" | "service_role";

export interface Db {
  pg: PGlite;
  /** Run `sql` as `role`, with auth.uid() = `uid`. Rolls back to the superuser afterwards. */
  as<T = Record<string, unknown>>(role: Role, uid: string | null, sql: string, params?: readonly unknown[]): Promise<T[]>;
  addUser(id: string, opts?: { anonymous?: boolean }): Promise<void>;
  sql<T = Record<string, unknown>>(sql: string, params?: readonly unknown[]): Promise<T[]>;
}

export async function createDb(): Promise<Db> {
  const pg = await PGlite.create();
  await pg.exec(SUPABASE_STUB);
  const dir = join(ROOT, "supabase/migrations");
  for (const f of readdirSync(dir).filter((f) => f.endsWith(".sql")).sort()) {
    await pg.exec(readFileSync(join(dir, f), "utf8"));
  }
  const sql = async <T>(q: string, params: unknown[] = []) => (await pg.query<T>(q, params)).rows;
  return {
    pg,
    sql,
    async addUser(id, opts = {}) {
      await pg.query("insert into auth.users (id, is_anonymous) values ($1, $2)", [id, opts.anonymous ?? false]);
    },
    async as<T>(role: Role, uid: string | null, q: string, params: readonly unknown[] = []) {
      return pg.transaction(async (tx) => {
        await tx.query(`select set_config('request.jwt.claim.sub', $1, true)`, [uid ?? ""]);
        await tx.exec(`set local role ${role}`);
        return (await tx.query<T>(q, [...params])).rows;
      });
    },
  };
}

export const uid = (n: number): string => `00000000-0000-4000-8000-${n.toString().padStart(12, "0")}`;
