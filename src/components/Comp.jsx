const Component = ({intro}) => {
    return (
        <div>   
            <span>Hello {intro?.name}, This React Component - {intro?.materi}</span>
        </div>
    )
}

export default Component;