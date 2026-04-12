import { School } from "../types/school";
import { SchoolClass } from "../types/school-class";

const schools: School[] = [
  {
    id: "1",
    name: "Escola Municipal João XXIII",
    address: "Rua das Flores, 123",
    phone: "(92) 3333-1111",
    principalName: "Maria Silva",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "2",
    name: "EMEF Tiradentes",
    address: "Av. Brasil, 456",
    phone: "(92) 3333-2222",
    principalName: "João Santos",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

const classes: SchoolClass[] = [
  {
    id: "1",
    schoolId: "1",
    name: "1º Ano A",
    shift: "Manhã",
    year: 2025,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "2",
    schoolId: "1",
    name: "2º Ano B",
    shift: "Tarde",
    year: 2025,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

type Handler = (
  url: string,
  method: string,
  init?: RequestInit,
) => Promise<Response | null>;

export const handlers: Handler[] = [
  async (url, method) => {
    if (url === "/schools" && method === "GET") {
      return json(schools);
    }

    return null;
  },

  async (url, method, init) => {
    if (url === "/schools" && method === "POST") {
      const body = JSON.parse(init?.body as string);

      const newSchool: School = {
        id: String(Date.now()),
        ...body,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      schools.push(newSchool);

      return json(newSchool, 201);
    }

    return null;
  },

  async (url, method) => {
    const match = url.match(/^\/schools\/([^/]+)$/);
    if (!match) return null;

    const id = match[1];

    if (method === "GET") {
      const school = schools.find((s) => s.id === id);

      if (!school) {
        return new Response(null, { status: 404 });
      }

      return json(school);
    }

    return null;
  },

  async (url, method, init) => {
    const match = url.match(/^\/schools\/([^/]+)$/);
    if (!match) return null;

    const id = match[1];

    if (method === "PUT") {
      const index = schools.findIndex((s) => s.id === id);

      if (index === -1) {
        return new Response(null, { status: 404 });
      }

      const body = JSON.parse(init?.body as string);

      schools[index] = {
        ...schools[index],
        ...body,
        updatedAt: new Date().toISOString(),
      };

      return json(schools[index]);
    }

    if (method === "DELETE") {
      const index = schools.findIndex((s) => s.id === id);

      if (index === -1) {
        return new Response(null, { status: 404 });
      }

      schools.splice(index, 1);

      return new Response(null, { status: 204 });
    }

    return null;
  },

  async (url, method) => {
    const match = url.match(/^\/schools\/([^/]+)\/classes$/);
    if (!match) return null;

    const schoolId = match[1];

    if (method === "GET") {
      const result = classes.filter((c) => c.schoolId === schoolId);
      return json(result);
    }

    return null;
  },

  async (url, method, init) => {
    if (url === "/classes" && method === "POST") {
      const body = JSON.parse(init?.body as string);

      const newClass: SchoolClass = {
        id: String(Date.now()),
        ...body,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      classes.push(newClass);

      return json(newClass, 201);
    }

    return null;
  },

  async (url, method, init) => {
    const match = url.match(/^\/classes\/([^/]+)$/);
    if (!match) return null;

    const id = match[1];

    if (method === "PUT") {
      const index = classes.findIndex((c) => c.id === id);

      if (index === -1) {
        return new Response(null, { status: 404 });
      }

      const body = JSON.parse(init?.body as string);

      classes[index] = {
        ...classes[index],
        ...body,
        updatedAt: new Date().toISOString(),
      };

      return json(classes[index]);
    }

    if (method === "DELETE") {
      const index = classes.findIndex((c) => c.id === id);

      if (index === -1) {
        return new Response(null, { status: 404 });
      }

      classes.splice(index, 1);

      return new Response(null, { status: 204 });
    }

    return null;
  },
];
