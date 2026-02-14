import Notes from './Notes';

export const Home = (props) => {
    return (
        <div style={{
            minHeight: 'calc(100vh - 64px)',
            padding: '30px 0 50px 0',
            background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)'
        }}>
            <div className="container">
                <Notes showAlert={props.showAlert} />
            </div>
        </div>
    );
};