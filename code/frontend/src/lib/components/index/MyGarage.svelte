<div id="div">
	<h1>My garage</h1>
    <div id="anchors">
        <a href="/addCar">Add a car</a>
        <a href="/addAuction">new Auction</a>
    </div>
</div>

<style>
	#div {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0 24px;
		border-bottom: 1px solid black;
	}
	a {
		padding: 10px;
        margin: 10px;
		background: #16181c;
		color: white;
		text-decoration: none;
	}
    a:hover {
        background-color: rgb(74, 73, 73);
    }
    #anchors {
        display: flex;
        justify-content: space-around;
    }

</style>
