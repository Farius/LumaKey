export type SparcSchemaScalar =
  | "uuid"
  | "string"
  | "text"
  | "integer"
  | "number"
  | "boolean"
  | "datetime"
  | "date"
  | "json"
  | "enum"
  | "reference"
  | "unknown";

export type SparcSchemaField = {
  type: SparcSchemaScalar;
  required: boolean;
  description?: string;
  enumValues?: readonly string[];
  references?: {
    app?: string;
    entity: string;
    field?: string;
  };
  default?: string;
  generated?: boolean;
  primaryKey?: boolean;
  unique?: boolean;
};

export type SparcSchemaEntity = {
  storage?: string;
  description?: string;
  fields: Record<string, SparcSchemaField>;
  constraints?: readonly string[];
  indexes?: readonly string[];
};

export type SparcDatasetView = {
  description?: string;
  fields: readonly string[];
};

export type SparcSchemaContract = {
  meta: {
    type: "app schema contract";
    project: string;
    updated: string;
    version: string;
  };
  purpose: string;
  runtimeArtifacts?: readonly {
    path: string;
    description?: string;
  }[];
  entities: Record<string, SparcSchemaEntity>;
  datasetViews?: Record<string, SparcDatasetView>;
  crossApplicationReferences?: readonly string[];
  compatibility?: readonly string[];
  gaps: readonly string[];
};

export const schema = {
  "meta": {
    "type": "app schema contract",
    "project": "lumakey",
    "updated": "2026-12-26 04:21:18 UTC+00:00",
    "version": "1.0"
  },
  "purpose": "Local data contracts for lumakey.",
  "runtimeArtifacts": [
    {
      "path": "LumaKey/settings.ini"
    }
  ],
  "entities": {
    "Brightness": {
      "fields": {
        "Step": {
          "type": "integer",
          "required": true,
          "default": "10"
        }
      }
    }
  },
  "gaps": [
    "The Windows INI section is mapped. macOS settings are separate."
  ]
} as const satisfies SparcSchemaContract;
