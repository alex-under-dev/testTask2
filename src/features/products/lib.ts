import { ColumnsType, ColumnType } from "antd/es/table";


type ColumnConfig<T> = {
  key: keyof T
  title: string
  width: string
   sorter?: (a: T, b: T) => number
  render?: ColumnType<T>['render']
}


export const createColumns = <T>(
  configs: ColumnConfig<T>[]
): ColumnsType<T> => {
  return configs.map(({ key, ...p }) => ({
    ...p,
    dataIndex: key as string,
    key: String(key),
  }))
}