import { createContentLoader } from 'vitepress'
import type DocsDb from '../../docs/DocsDb.vue'

type Profile = {
  id: InstanceType<typeof DocsDb>['$props']['id']
  label: string
  name: string
  guide?: string
}

declare const data: Profile[]
export { data }

// Short labels fit the logo grid. Keep each full profile name for its tooltip.
const names: Record<string, string> = {
  'Oracle Database': 'Oracle',
  'Databricks SQL': 'Databricks',
  'IBM Db2': 'DB2',
  'Apache Cassandra (3.0+)': 'Cassandra',
  'Apache Hive': 'Hive',
  'Google BigQuery': 'BigQuery',
  'Amazon Redshift': 'Redshift',
  'IBM Informix': 'Informix',
  'Apache Derby': 'Derby',
  'OceanBase (MySQL mode)': 'OceanBase MySQL',
  'OceanBase (Oracle mode)': 'OceanBase Oracle',
  'Apache Kylin': 'Kylin',
  'Apache Doris': 'Doris',
  'Dameng (DM8)': 'DM8',
  'HighGo DB': 'HighGo',
  'Turso (libSQL)': 'Turso',
  'EnterpriseDB (EDB)': 'EnterpriseDB',
  'Fujitsu Enterprise Postgres': 'Fujitsu Postgres',
  'SingleStore (MemSQL)': 'SingleStore',
  'AlloyDB for PostgreSQL': 'AlloyDB',
  'Cloud SQL for PostgreSQL': 'Cloud SQL PostgreSQL',
  'Cloud SQL for MySQL': 'Cloud SQL MySQL',
}

export default createContentLoader<Profile[]>('docs/sqlkit/supported-databases.md', {
  includeSrc: true,
  transform: ([guide]) => {
    const source = guide.src ?? ''
    const rows = source.matchAll(/^\| <DocsDb id="([^"]+)" label="([^"]+)"(?: href="([^"]+)")? \/>/gm)
    const profiles = Array.from(rows, ([, id, label, href]) => ({
      id: id as Profile['id'], label, name: names[label] ?? label, guide: href,
    }))
    if (!profiles.length || profiles.length !== source.match(/<DocsDb /g)?.length) {
      throw new Error('Missing SqlKit connection profiles in the supported databases guide')
    }
    return profiles
  },
})
