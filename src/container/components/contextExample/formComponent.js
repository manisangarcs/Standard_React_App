import react from 'react'
import { ProfileDisplay } from './profileDisplay'

export function FormComponent() {

    return(
        <div>
            <FormContext.provider value={"new values "}>
                <ProfileDisplay />
            </FormContext.provider>
        </div>
    )
}