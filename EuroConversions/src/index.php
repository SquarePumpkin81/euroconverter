<?php include 'includes/header.php' ?>

<body>
<div>
<form onSubmit="storedConversion(event)">
<h3>Euros to USD</h3>
    <div class="input-area">
    <label for="number-input">
            <input id="number-input" name="number-input" type="text" placeholder="Enter EU Amount"/>
        </label>
        <button type="submit">Convert</button>
    </div>
</form>

<p id="converted"></p>

</div>
</body>


<?php include 'includes/footer.php' ?>