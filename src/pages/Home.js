function Home(){
    return(
        <div>
            <div className="card">
                <h2>Welcome to the Student Management System</h2>
                <p>This system allows you to manage student information, including adding, updating, and deleting student records. You can also view student details and generate reports.</p>
            </div>
            <div className="card">
                <h3>Quick Actions</h3>
                <div className="quick-actions">
                    <button>Add New Student</button>
                    <button>View All Students</button>
                    <button>Generate Report</button>
                </div>
            </div>
        </div>
    );
}

export default Home;