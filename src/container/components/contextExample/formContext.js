import createContext from 'react'

const defaultValues = {
    name: "",
    age: "",
    project: ""
}
export const FormContext = createContext(defaultValues)