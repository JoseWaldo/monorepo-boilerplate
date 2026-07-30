const fs = require("node:fs");
const path = require("node:path");

const schemaPath = process.argv[2];

if (!schemaPath) {
  console.error("Uso: node check-naming.js <ruta/schema.prisma>");
  process.exit(1);
}

const content = fs.readFileSync(path.resolve(schemaPath), "utf-8");
const lines = content.split("\n");

const errors = [];
const models = {};
let currentModel = null;
let currentModelLines = [];
let currentEnum = null;

function isLowerSnakeCase(name) {
  return /^[a-z][a-z0-9]*(_[a-z][a-z0-9]*)*$/.test(name);
}

function isCompoundName(name) {
  return name.includes("_") || /[A-Z]/.test(name) && /[a-z]/.test(name) && name !== name.toUpperCase();
}

for (let i = 0; i < lines.length; i++) {
  const line = lines[i].trim();

  const modelMatch = line.match(/^model\s+(\w+)/);
  if (modelMatch) {
    currentModel = modelMatch[1];
    currentModelLines = [line];
    models[currentModel] = { line: i + 1, hasMap: false, columns: [] };
    continue;
  }

  if (currentModel) {
    currentModelLines.push(line);

    const mapMatch = line.match(/^\s*@@map\("(\w+)"\)/);
    if (mapMatch) {
      models[currentModel].hasMap = true;
      const tableName = mapMatch[1];
      if (!tableName.startsWith("tbl_")) {
        errors.push(`Linea ${i + 1}: La tabla '${tableName}' no usa prefijo 'tbl_' en @@map`);
      }
    }

    const fieldMatch = line.match(/^\s*(\w+)\s+\w+/);
    if (fieldMatch && !line.includes("@@") && !line.includes("@id") && !line.includes("@default")) {
      const fieldName = fieldMatch[1];
      const hasMap = line.includes("@map(");

      if (isCompoundName(fieldName) && !hasMap) {
        errors.push(
          `Linea ${i + 1}: La columna '${fieldName}' en modelo '${currentModel}' es compuesta pero no tiene @map("snake_case")`,
        );
      }
    }

    if (line === "}" || (line.startsWith("}") && lines[i + 1] && !lines[i + 1].trim().startsWith("model"))) {
      currentModel = null;
      currentModelLines = [];
    }
  }

  const enumMatch = line.match(/^enum\s+(\w+)/);
  if (enumMatch) {
    currentEnum = { name: enumMatch[1], line: i + 1, hasMap: false, values: [] };
    continue;
  }

  if (currentEnum) {
    const mapMatch = line.match(/^\s*@@map\("(\w+)"\)/);
    if (mapMatch) {
      currentEnum.hasMap = true;
      const dbName = mapMatch[1];
      if (!dbName.startsWith("enum_") || !isLowerSnakeCase(dbName.replace(/^enum_/, ""))) {
        errors.push(`Linea ${i + 1}: El enum '${currentEnum.name}' tiene @@map("${dbName}") pero debe ser "enum_" + lower_snake_case`);
      }
    }

    const valueMapMatch = line.match(/@map\("(\w+)"\)/);
    const valueNameMatch = line.match(/^\s*(\w+)\s/);
    if (valueNameMatch && !line.includes("@@") && line !== "}") {
      const valueName = valueNameMatch[1];
      if (valueMapMatch) {
        const mappedValue = valueMapMatch[1];
        if (!isLowerSnakeCase(mappedValue)) {
          errors.push(`Linea ${i + 1}: El valor '${valueName}' del enum '${currentEnum.name}' tiene @map("${mappedValue}") pero no es lower_snake_case`);
        }
      } else {
        errors.push(`Linea ${i + 1}: El valor '${valueName}' del enum '${currentEnum.name}' no tiene @map("lower_snake_case")`);
      }
    }

    if (line === "}" || (line.startsWith("}") && lines[i + 1] && !lines[i + 1].trim().startsWith("model"))) {
      if (!currentEnum.hasMap) {
        errors.push(`Linea ${currentEnum.line}: El enum '${currentEnum.name}' no tiene @@map("enum_*")`);
      }
      currentEnum = null;
    }
  }
}

for (const [modelName, info] of Object.entries(models)) {
  if (!info.hasMap) {
    errors.push(`Linea ${info.line}: El modelo '${modelName}' no tiene @@map("tbl_*")`);
  }
}

if (errors.length > 0) {
  console.log(`Se encontraron ${errors.length} error(es):\n`);
  errors.forEach((e) => console.log(`  - ${e}`));
  process.exit(1);
}

console.log("Todas las convenciones de schema verificadas correctamente.");
