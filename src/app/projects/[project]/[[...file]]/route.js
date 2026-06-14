import { readFile, stat } from "fs/promises";
import path from "path";

export const runtime = "nodejs";

const projects = {
  "moti-music": {
    directory: path.join(/*turbopackIgnore: true*/ process.cwd(), "Moti-Music"),
    entry: "index.html",
  },
  "fg-school-project": {
    directory: path.join(
      /*turbopackIgnore: true*/ process.cwd(),
      "School Project"
    ),
    entry: "FG.html",
  },
};

const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".mp3": "audio/mpeg",
  ".mp4": "video/mp4",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
};

export async function GET(request, { params }) {
  const { project, file } = await params;
  const config = projects[project];

  if (!config) {
    return new Response("Project not found", { status: 404 });
  }

  const baseDirectory = path.resolve(config.directory);
  const requestedPath = file?.length ? file.join(path.sep) : config.entry;
  const filePath = path.resolve(baseDirectory, requestedPath);
  const relativePath = path.relative(baseDirectory, filePath);

  if (relativePath.startsWith("..") || path.isAbsolute(relativePath)) {
    return new Response("Not found", { status: 404 });
  }

  try {
    const fileStat = await stat(filePath);

    if (!fileStat.isFile()) {
      return new Response("Not found", { status: 404 });
    }

    const body = await readFile(filePath);
    const extension = path.extname(filePath).toLowerCase();
    const contentType = contentTypes[extension] ?? "application/octet-stream";

    if (extension === ".html") {
      const html = body
        .toString("utf8")
        .replace("<head>", `<head>\n<base href="/projects/${project}/">`);

      return new Response(html, {
        headers: {
          "Content-Type": contentType,
        },
      });
    }

    return new Response(body, {
      headers: {
        "Content-Type": contentType,
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
