export const LANGUAGES = [
  { id: "python", name: "Python", ext: "py", monaco: "python", category: "Scripting & AI" },
  { id: "javascript", name: "JavaScript", ext: "js", monaco: "javascript", category: "Web & App" },
  { id: "typescript", name: "TypeScript", ext: "ts", monaco: "typescript", category: "Web & App" },
  { id: "java", name: "Java", ext: "java", monaco: "java", category: "Systems" },
  { id: "c++", name: "C++", ext: "cpp", monaco: "cpp", category: "Systems" },
  { id: "c", name: "C", ext: "c", monaco: "c", category: "Systems" },
  { id: "csharp", name: "C#", ext: "cs", monaco: "csharp", category: "Systems" },
  { id: "golang", name: "Go", ext: "go", monaco: "go", category: "Systems" },
  { id: "rust", name: "Rust", ext: "rs", monaco: "rust", category: "Systems" },
  { id: "swift", name: "Swift", ext: "swift", monaco: "swift", category: "Web & App" },
  { id: "kotlin", name: "Kotlin", ext: "kt", monaco: "kotlin", category: "Web & App" },
  { id: "dart", name: "Dart", ext: "dart", monaco: "dart", category: "Web & App" },
  { id: "php", name: "PHP", ext: "php", monaco: "php", category: "Web & App" },
  { id: "ruby", name: "Ruby", ext: "rb", monaco: "ruby", category: "Scripting & AI" },
  { id: "sql", name: "SQL", ext: "sql", monaco: "sql", category: "Data & Query" },
  { id: "postgresql", name: "PostgreSQL", ext: "sql", monaco: "pgsql", category: "Data & Query" },
  { id: "mysql", name: "MySQL", ext: "sql", monaco: "mysql", category: "Data & Query" },
  { id: "mongodb", name: "MongoDB", ext: "js", monaco: "javascript", category: "Data & Query" },
  { id: "redis", name: "Redis", ext: "redis", monaco: "redis", category: "Data & Query" },
  { id: "elasticsearch", name: "Elasticsearch", ext: "json", monaco: "json", category: "Data & Query" },
  { id: "cql", name: "CQL", ext: "cql", monaco: "sql", category: "Data & Query" },
  { id: "pyspark", name: "PySpark", ext: "py", monaco: "python", category: "Data & Query" },
  { id: "r", name: "R", ext: "r", monaco: "r", category: "Data & Query" },
  { id: "julia", name: "Julia", ext: "jl", monaco: "julia", category: "Data & Query" },
  { id: "matlab", name: "MATLAB", ext: "m", monaco: "plaintext", category: "Data & Query" },
  { id: "sas", name: "SAS", ext: "sas", monaco: "plaintext", category: "Data & Query" },
  { id: "scala", name: "Scala", ext: "scala", monaco: "scala", category: "Functional" },
  { id: "haskell", name: "Haskell", ext: "hs", monaco: "plaintext", category: "Functional" },
  { id: "elixir", name: "Elixir", ext: "ex", monaco: "elixir", category: "Functional" },
  { id: "erlang", name: "Erlang", ext: "erl", monaco: "plaintext", category: "Functional" },
  { id: "clojure", name: "Clojure", ext: "clj", monaco: "clojure", category: "Functional" },
  { id: "fsharp", name: "F#", ext: "fs", monaco: "fsharp", category: "Functional" },
  { id: "ocaml", name: "OCaml", ext: "ml", monaco: "plaintext", category: "Functional" },
  { id: "elm", name: "Elm", ext: "elm", monaco: "plaintext", category: "Functional" },
  { id: "lisp", name: "Lisp", ext: "lisp", monaco: "plaintext", category: "Functional" },
  { id: "scheme", name: "Scheme", ext: "scm", monaco: "scheme", category: "Functional" },
  { id: "racket", name: "Racket", ext: "rkt", monaco: "scheme", category: "Functional" },
  { id: "objc", name: "Objective-C", ext: "m", monaco: "objective-c", category: "Systems" },
  { id: "assembly", name: "Assembly", ext: "asm", monaco: "plaintext", category: "Systems" },
  { id: "fortran", name: "Fortran", ext: "f90", monaco: "plaintext", category: "Systems" },
  { id: "cobol", name: "COBOL", ext: "cob", monaco: "plaintext", category: "Systems" },
  { id: "ada", name: "Ada", ext: "adb", monaco: "plaintext", category: "Systems" },
  { id: "pascal", name: "Pascal", ext: "pas", monaco: "pascal", category: "Systems" },
  { id: "crystal", name: "Crystal", ext: "cr", monaco: "ruby", category: "Systems" },
  { id: "groovy", name: "Groovy", ext: "groovy", monaco: "java", category: "Scripting & AI" },
  { id: "lua", name: "Lua", ext: "lua", monaco: "lua", category: "Scripting & AI" },
  { id: "perl", name: "Perl", ext: "pl", monaco: "perl", category: "Scripting & AI" },
  { id: "tcl", name: "Tcl", ext: "tcl", monaco: "tcl", category: "Scripting & AI" },
  { id: "coffeescript", name: "CoffeeScript", ext: "coffee", monaco: "coffeescript", category: "Web & App" },
  { id: "actionscript", name: "ActionScript", ext: "as", monaco: "javascript", category: "Web & App" },
  { id: "haxe", name: "Haxe", ext: "hx", monaco: "plaintext", category: "Web & App" },
  { id: "vala", name: "Vala", ext: "vala", monaco: "csharp", category: "Systems" },
];

export const LANGUAGE_MAP = Object.fromEntries(
  LANGUAGES.map((l) => [l.id, l])
);

export const LANGUAGE_CATEGORIES = [
  "All",
  "Web & App",
  "Systems",
  "Scripting & AI",
  "Data & Query",
  "Functional",
];

export function getLanguageMeta(id) {
  return (
    LANGUAGE_MAP[id] || {
      id,
      name: id ? id.toUpperCase() : "Text",
      ext: "txt",
      monaco: "plaintext",
      category: "Other",
    }
  );
}

export function getLanguageIcon(id) {
  return `/codeimg/${id}.svg`;
}

export const SAMPLE_SNIPPETS = {
  javascript: `// Fetch and aggregate active users
async function getActiveUsers(apiUrl) {
  const res = await fetch(apiUrl);
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
  const users = await res.json();
  return users
    .filter((u) => u.active)
    .map(({ id, name, role }) => ({ id, name, role }));
}`,
  python: `# Fetch and aggregate active users
import requests

def get_active_users(api_url: str) -> list[dict]:
    res = requests.get(api_url, timeout=10)
    res.raise_for_status()
    return [
        {"id": u["id"], "name": u["name"], "role": u["role"]}
        for u in res.json()
        if u.get("active")
    ]`,
  typescript: `interface User {
  id: string;
  name: string;
  role: string;
  active: boolean;
}

export async function getActiveUsers(apiUrl: string): Promise<Omit<User, "active">[]> {
  const res = await fetch(apiUrl);
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
  const users: User[] = await res.json();
  return users.filter((u) => u.active).map(({ id, name, role }) => ({ id, name, role }));
}`,
  rust: `use serde::{Deserialize, Serialize};

#[derive(Deserialize)]
struct User {
    id: String,
    name: String,
    role: String,
    active: bool,
}

#[derive(Serialize)]
struct ActiveUser {
    id: String,
    name: String,
    role: String,
}

fn filter_active(users: Vec<User>) -> Vec<ActiveUser> {
    users.into_iter()
        .filter(|u| u.active)
        .map(|u| ActiveUser { id: u.id, name: u.name, role: u.role })
        .collect()
}`,
  golang: `package main

type User struct {
	ID     string \`json:"id"\`
	Name   string \`json:"name"\`
	Role   string \`json:"role"\`
	Active bool   \`json:"active"\`
}

func FilterActive(users []User) []User {
	var out []User
	for _, u := range users {
		if u.Active {
			out = append(out, u)
		}
	}
	return out
}`,
};
