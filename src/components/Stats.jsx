function Stats({ tasks }) {
    const total = tasks.length;

    const completed = tasks.filter(
        (task) => task.completed
    ).length;

    const pending = total - completed;

    const stats = [
        {
            title: "COMPLETED",
            number: completed,
            style: "completed"
        },
        {
            title: "TOTAL",
            number: total,
            style: "total"
        },
        {
            title: "PENDING",
            number: pending,
            style: "pending"
        }
    ];

    return (
        <section className="stats-container">
            {stats.map((item, index) => (
                <div
                    className={`stat-card ${item.style}`}
                    key={index}
                >
                    <p>{item.title}</p>
                    <h2>{item.number}</h2>
                </div>
            ))}
        </section>
    );
}

export default Stats;