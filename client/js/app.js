const ctx = document.getElementById('analyticsChart');


new Chart(ctx, {
type: 'bar',
data: {
labels: ['Total Records','Duplicates Removed','Missing Values'],
datasets: [{
label: 'Data Cleaning Analytics',
data: [120, 15, 8]
}]
}
});