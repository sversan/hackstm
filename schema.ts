
import { ServiceStatus } from '../types';

/**
 * SCHEMA DEFINITION (Relational Concept)
 * 
 * Table: offers
 * - id: UUID (Primary Key)
 * - client_name: VARCHAR(255)
 * - client_email: VARCHAR(255)
 * - service_type: VARCHAR(100)
 * - description: TEXT
 * - proposed_price: DECIMAL(10, 2)
 * - status: service_status (ENUM)
 * - location: VARCHAR(100)
 * - created_at: TIMESTAMP
 * - updated_at: TIMESTAMP
 * 
 * Table: audit_logs
 * - id: UUID (Primary Key)
 * - offer_id: UUID (Foreign Key)
 * - action: VARCHAR(50)
 * - timestamp: TIMESTAMP
 */

export interface DatabaseSchema {
  tables: {
    offers: {
      name: string;
      columns: Array<{
        name: string;
        type: string;
        constraints?: string[];
      }>;
    };
    audit_logs: {
      name: string;
      columns: Array<{
        name: string;
        type: string;
        constraints?: string[];
      }>;
    };
  };
}

export const HACKSTM_SCHEMA: DatabaseSchema = {
  tables: {
    offers: {
      name: 'offers',
      columns: [
        { name: 'id', type: 'UUID', constraints: ['PRIMARY KEY', 'DEFAULT gen_random_uuid()'] },
        { name: 'client_name', type: 'VARCHAR(255)', constraints: ['NOT NULL'] },
        { name: 'client_email', type: 'VARCHAR(255)', constraints: ['NOT NULL'] },
        { name: 'service_type', type: 'VARCHAR(100)', constraints: ['NOT NULL'] },
        { name: 'description', type: 'TEXT' },
        { name: 'proposed_price', type: 'DECIMAL(10, 2)', constraints: ['CHECK (proposed_price >= 0)'] },
        { name: 'status', type: 'service_status', constraints: ['DEFAULT \'pending\''] },
        { name: 'location', type: 'VARCHAR(100)', constraints: ['DEFAULT \'Lugoj\''] },
        { name: 'created_at', type: 'TIMESTAMP', constraints: ['DEFAULT now()'] },
        { name: 'updated_at', type: 'TIMESTAMP', constraints: ['DEFAULT now()'] },
      ]
    },
    audit_logs: {
      name: 'audit_logs',
      columns: [
        { name: 'id', type: 'UUID', constraints: ['PRIMARY KEY'] },
        { name: 'offer_id', type: 'UUID', constraints: ['REFERENCES offers(id)'] },
        { name: 'action', type: 'VARCHAR(50)' },
        { name: 'timestamp', type: 'TIMESTAMP' },
      ]
    }
  }
};
