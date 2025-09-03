//Tipos

import { UserRole } from "../enums/user_role";
import { connections } from "../infra/connection";

type User = {
  name: string;
  email: string;
  passoword: string;
  role: UserRole;
  created_at: string;
};

//Funções de conexção com o banco

// CRUD -> C -> CREATE (inserir)
//         R -> READ (leitura)
//         U -> UPDATE (atualizar)
//         D -> DELETE (deletar)

export async function insert(user: User) {
  await connections.query(
    "INSERT INTO user(name, email, password, role) VALUES ($1, $2, $3, $4)",
    [
      user.name,
      user.email,
      user.passoword,
      user.role,
    ],
  );
}

export async function getAll() {
  const { rows } = await connections.query("SELECT * FROM user;");
}

export async function UPDATE(user: User) {
  await connections.query(
    "UPDATE user SET name = $1, email =$2, password= $3, role = $4, WHERE = id=$5",
    [
      user.name, user.email, user.passoword, user.role
    ],
  );
}
